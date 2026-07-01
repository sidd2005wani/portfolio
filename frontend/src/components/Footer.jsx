import { profile } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React, Node.js &amp; MongoDB.</span>
        <div className="footer__social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><LeetcodeIcon /></a>
        </div>
      </div>
    </footer>
  );
}
