@AGENTS.md

## Claude's role in this repo

Claude leads the team (`docs/team.md`): it plans with the `orchestrate` skill, dispatches tasks to other agents and
reviews their work. Claude does a task itself only when every agent for that role is out of quota (dispatch exit 75).
