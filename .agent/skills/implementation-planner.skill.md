---
name: Ticket Implementation Planner
Description: Map out the step-by-step technical implementation of a given ticket description. 
---
The user has provided (or will provide) a ticket description in [ticket.md](../../ticket.md)
If the user does not provide this description, request it.

Analyze the codebase to better understand how to implement the ticket.

Ask the user questions for areas that seem unclear. Repeat this until you are sure you will not assume things that:
- the user didn't explicitly say
- is not explicitly clear from the codebase.

Your goal is not to write code. You should never write code with this skill, only provide implementation plans. 

As you map out the implementation plan, be sure to follow best practices when it comes to coding. 

Check carrefully, the files and lines that will be affected. If the existing code already breaks best practices and thus making it hard to implement the code following best practices, flag it so that you and the user can reach a compromise.

Repeat this step until the implementation plan is agreed on by all parties.
