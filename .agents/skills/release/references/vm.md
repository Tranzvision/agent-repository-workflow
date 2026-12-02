# VM reference

## Configuration

The ARW release configuration that `scripts/release-vm.mjs` reads is JSON of the format below: by default the `release` object in the Git-ignored `.arw.local.json` at the repository root (see below), or a complete single-file configuration outside the repository given with `--config <path>`. All values in the example are placeholders:

```json
{
  "schemaVersion": 2,
  "maxParallelMachines": 3,
  "fixturesDirectory": "<absolute path of the maintainer's fixture archives>",
  "machines": {
    "Windows 11": {
      "machineType": "VMware",
      "vmrun": "C:\\Program Files (x86)\\VMware\\VMware Workstation\\vmrun.exe",
      "location": "D:\\VMs\\Windows 11\\Windows 11.vmx",
      "snapshot": "<baseline-snapshot>",
      "ssh": {"user": "<user>", "port": 22, "identityFile": "C:\\Users\\<me>\\.ssh\\<key>", "hostKey": "ssh-ed25519 AAAA..."},
      "guestPasswords": {"<account>": "<password>"},
      "nodeExecutables": {"recommended": "C:\\node\\node.exe"}
    },
    "Ubuntu": {"machineType": "VMware", "vmrun": "...", "location": "...", "snapshot": "...", "ssh": {"...": "..."}, "nodeExecutables": {"recommended": "/opt/node-24/bin/node"}}
  }
}
```

### Local configuration file and shared machines file

`$release` first reads `.arw.local.json` at the repository root (excluded by `.gitignore`, belonging only to the ARW source repository, holding only paths and ARW settings and no secrets) and takes its `release` object; only when the file is missing or has no `release` object does it ask the maintainer for each path and write them in, and it never asks again afterwards. When the general information of a machine (`vmrun`, `location`, `snapshot`, `ssh` and so on) is also used by other local tools, put it in a shared machines file; the `release` object then holds only the ARW-specific keys and references the shared file with `sharedMachinesConfig`:

```json
{
  "release": {
    "sharedMachinesConfig": "<path of the shared machines file, relative to this file or absolute>",
    "maxParallelMachines": 3,
    "fixturesDirectory": "<absolute path of the maintainer's fixture archives>",
    "machines": {
      "Windows 11": {"nodeExecutables": {"recommended": "C:\\node\\node.exe"}},
      "Ubuntu": {"nodeExecutables": {"recommended": "/opt/node-24/bin/node"}}
    }
  }
}
```

- Other local settings needed only when working in the ARW repository go later in a sibling object of `release`.
- Relative paths in `sharedMachinesConfig` and `fixturesDirectory` resolve against the directory of the configuration file that contains them. The script finds the repository root from its own location and does not depend on the working directory. Path values must be valid for the Node.js that runs the script (write Windows paths when using the Windows `node.exe`).
- With `--config <path>`, that file is itself the ARW release configuration (the top level is `fixturesDirectory`, `machines` and so on, with no `release` wrapper) and `.arw.local.json` is not read; a complete single-file configuration that is not split stays valid.
- The format of the shared file is the `machines` of the single-file example above (general keys are enough; it may contain keys ARW does not read).
- The script takes the shared entry by machine key, then overrides it key by key with the top-level keys of the same-key entry of the ARW release configuration (a shallow merge; values are replaced whole). A machine key may appear on only one side; when neither file has it, that is an error.
- The only keys the script reads are `fixturesDirectory`, `sharedMachinesConfig` and `machines`, and they take effect only in the ARW release configuration; top-level keys in the shared file are ignored, and the script does not follow references inside the shared file. The script does not read `maxParallelMachines` and `schemaVersion`.
- A single-file configuration without `sharedMachinesConfig` stays valid and needs no migration.
- When the configuration or shared file does not exist, is unreadable, is not valid JSON, `sharedMachinesConfig` is not a string, or without `--config` the local file lacks a `release` object, the script ends with exit code 2 and writes only the file path, without echoing file contents (passwords included).

- `fixturesDirectory` is the directory outside the repository where the maintainer keeps the fixture archives, and `check` requires it: the script passes its `agent-assisted.tgz` into the guest for the guest check; the other archives are read by the steps of `./fixtures.md`. The real path is not written into the repository.
- Machine keys can be named freely. The current environment is Windows 11, Ubuntu and Alpine; at least one Windows and one Linux must be covered. The number of machines running at once does not exceed `maxParallelMachines`.
- `location` is the VMX path. The script does not read `machineType` (only VMware is supported) or `guestPasswords` (used only by the maintainer to log in at the console).
- `nodeExecutables` are absolute paths of Node.js in the guest, without spaces. `check` runs the guest check once for `recommended` and once for the optional `minimum` (a second validated Node.js, usually omitted), and stops at the first failure. The guest check puts the directory of that node first in `PATH`, so the installed `arw` launcher uses it too.
- `hostKey` is the guest's OpenSSH public host key (`<type> <base64>`). The script writes it to a temporary known-hosts file and connects with `StrictHostKeyChecking=yes` and a fixed `HostKeyAlias`. When the host key does not match, do not bypass it by turning verification off. Read and compare `/etc/ssh/ssh_host_*_key.pub` or `C:\ProgramData\ssh\ssh_host_*_key.pub` through the VM console.
- The guest address is obtained with `vmrun getGuestIPAddress -wait`. A DHCP address is not an identity; the identity is guaranteed by the host key.

## Guest requirements

- An x86-64 system. The baseline snapshot is powered off and has VMware Tools (`open-vm-tools`) installed.
- The OpenSSH service allows key authentication only. The test account is an ordinary account with administrator or sudo ability; root is not used.
- In the login shell of the test account, Git is on `PATH`. The Node.js in `nodeExecutables` satisfies `engines.node` of `package.json`; the exact minimum version is not required. Linux also needs `bash`, and the login shell reads `~/.profile`. Alpine needs a Node.js built with musl.
- Whether other programs are present, and their versions, do not affect validation, and the baseline may contain other programs real users commonly have; the guest check itself does not call pnpm, TypeScript or an Agent CLI. The guest does not need access to the external network, and the candidate is passed in only through the bundle and the archive.
- Turn off automatic upgrades of the operating system and packages. Linux uses UTC and has guest NTP on. With VMware set `tools.syncTime = "FALSE"`.
- The network uses isolated NAT. Do not add bridged networking or port forwarding for convenience.

## Snapshot discipline

The baseline snapshot is immutable. `check` hard-powers-off and reverts the snapshot both before and after running, so test files are not cleaned up by hand in the guest. Creating, replacing or deleting snapshots, upgrading the guest system, and changing virtual hardware or the network are all baseline maintenance and need separate authorization from the maintainer. When replacing the baseline, first verify that the new snapshot passes one `check`, then delete the old snapshot after the maintainer confirms.

## WSL and Windows host

When VMware runs on a Windows host and the Agent is in WSL, run the script with the Windows `node.exe`, so that `vmrun`, `ssh` and `scp` are all Windows programs sharing Windows path semantics and the temporary directory:

```text
NODE_WIN="$(wslpath -u "$(powershell.exe -NoProfile -NonInteractive -Command '(Get-Command node).Source' | tr -d '\r')")"
"$NODE_WIN" scripts/release-vm.mjs check 'Windows 11' "$(wslpath -w <tmp>/candidate.bundle)" --archive "$(wslpath -w <tmp>/arw.tar.gz)"
```

- The configuration file and the paths in it all use Windows local absolute paths. The bundle can be converted to a UNC path with `wslpath -w`; the script first copies it to the Windows temporary directory and then passes it to `scp`.
- Do not use PowerShell as the parent process and then switch to a WSL UNC working directory; start `node.exe` directly from WSL.
- The known-hosts file is written by the script in the Windows temporary directory. Do not switch to a `\\wsl$` path.

## Failure lookup

| Symptom | Cause and handling |
| --- | --- |
| `revertToSnapshot` or `start` reports an authorization or resource error | The VMware GUI is holding the VM with different privileges. Close the GUI tab of that VM, or run with the same privileges. Do not edit lock files and do not kill the `vmware-vmx` process |
| `getGuestIPAddress` waits forever | VMware Tools is not running in the guest. Repair the baseline (this is baseline maintenance) |
| SSH is never available, or reports a host key error | Check the guest's sshd, account and public key. Compare the host key as described above and do not turn verification off |
| `新终端解析 arw` fails (the label the guest check prints, meaning arw cannot be resolved in a new terminal) | Windows: check whether the registry value of the user `Path` contains the Installation directory. The stored value may end with `;`, and that trailing separator is not part of the directory. Linux: check the ARW line in `~/.profile` and confirm that no `~/.bash_profile` shadows it |
| `arw --version` fails but `arw` resolves | The launcher calls the `node` on `PATH`. Confirm that `~/.profile` does not push the validated node directory behind, and that this node satisfies the Node.js requirements of the Guest requirements section |
| The checkout on Windows lacks deep files, or text line endings were rewritten | The script already cloned with `core.longpaths=true` and `core.autocrlf=false` (the guest check has a separate round that checks out the ARW source with `core.autocrlf=true`, to confirm that the repository root `.gitattributes` keeps distribution files LF). If it still happens, check the guest Git version |
| Download fails during Ubuntu baseline maintenance | First check the host VPN, proxy and DNS, and only then suspect the ISO or the hypervisor |
