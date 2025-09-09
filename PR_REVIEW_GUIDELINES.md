# Pull Request Review Guidelines

When reviewing pull requests, follow these steps:

1. **Architecture & Design**
   - Does the code align with our project’s architecture?
   - Is the solution scalable and maintainable?

2. **Security**
   - No hardcoded secrets or credentials.
   - Validate all user inputs.
   - Ensure encryption is applied where necessary.

3. **Code Quality**
   - Follow TypeScript/JavaScript best practices.
   - Enforce ESLint + Prettier rules.
   - Keep functions small and single-responsibility.

4. **Testing**
   - All new features must include unit tests.
   - Ensure critical paths are covered.

5. **Documentation**
   - Update `README.md` if setup or usage changes.
   - Add inline code comments for complex logic.

6. **Performance**
   - Avoid unnecessary loops or nested queries.
   - Use async/await instead of blocking calls.

---

## 4. Workflow
- Contributor opens PR.  
- CodeRabbit runs automatically.  
- It reads `.coderabbit.yml` + `PR_REVIEW_GUIDELINES.md`.  
- It posts a **detailed, structured review** in PR comments.  

---

✅ This way, your **README/PR_REVIEW_GUIDELINES.md** acts like a **review playbook**, and CodeRabbit enforces it on every PR.  

Would you like me to **draft a ready-to-use `PR_REVIEW_GUIDELINES.md` template** tailored for your **NestJS + AWS CDK project** so CodeRabbit reviews with that lens?