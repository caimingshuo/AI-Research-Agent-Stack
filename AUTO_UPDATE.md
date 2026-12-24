# Refreshing the catalog

The existing [GitHub Actions workflow](.github/workflows/auto-update.yml) runs daily at 02:17 UTC. Use **Actions → Auto Update AI Research Agent Stack → Run workflow** on main for an immediate refresh.

| Mode | What happens |
| --- | --- |
| stars-only | Fetch public repository metadata, render both READMEs and the Pages snapshot, then publish. This is the scheduled mode. |
| discover-only | List possible additions in the log. No files are written. |
| all | Discover candidates, then run the regular refresh. |

The updater uses GitHub repository IDs so renames keep working. It reads star counts, canonical repository names, creation and last-push dates, and archive flags. Counts include each tracked repository exactly once, including archived entries. The UTC timestamp records the metadata check. Curation and paper selection are manual.

## Local use

Install Python 3.9+ and GitHub CLI. Authenticate with `gh auth login` for API requests. Offline checks and rendering only need Python.

```sh
python3 update_stack.py --update-stars
python3 update_stack.py --check
python3 -m http.server 8000 --directory docs
```

Preview at http://localhost:8000/. For editorial changes, run `python3 update_stack.py --render` to rebuild from the local data without changing the snapshot time. Use `--check-new` to list candidates. Local runs only push with explicit `--commit`.

## Publishing

Pages serves `main:/docs`. The scheduled job commits only the two JSON files and two READMEs, then explicitly requests a Pages build. If a lookup fails or a repository becomes private, no new snapshot is written. Review the failed ID before removing or replacing a record. If publishing fails after the commit, rerun the workflow and check Pages deployment status.
