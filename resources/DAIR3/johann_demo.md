---
title: Everyday Reproducibilty 
---

### Reproducibility and its Goals 

### Outline:

* What is "reproducibility"?
* Goals of reproducibility
* Discussion

### Reproducibility...
... and other words that start with "R"

* reproducibility
* replicability 
* repeatability
* robustness
* rigor

**Our focus:** computational reproducibility

### Reproducibility: goals

What are we really trying to achieve?

* **Reproducible:** Entire analysis fully and exactly reproducible
* **User friendly:** Easy to access, install, run
* **Transparent:** Easy to inspect, understand, modify
* **Reusable:** Others may build upon the project
* **Version controlled**
* **Archived**


### Fully and exactly reproducible  
   * The "most original" data should be available
   * Include all code necessary to get from the original data to the final results 
   * The code should directly produce the plots / tables / numbers in the paper
   * All software dependencies should be specified and ideally included with the code
   * Random seeds specified
   * etc.


### User friendly  
   * Code easy to access and inspect, ideally even without downloading
   * Should require minimal effort for a user to install and run
   * Should cause minimal disruption to a user's resources (e.g., not install unwanted software on their system)
   * etc.
   

### Transparent  
  * Code should be well-organized and documented, ideally in a notebook format.
  * Highlight key analytical choices, such as statistical tuning parameters.
  * Use interactive elements (e.g., widgets) to help users explore different options.
  * Enable results caching for quick re-runs after minor modifications.
  * Provide both raw and cleaned/reformatted data when necessary for clarity.


### Reusable
   * Code should be portable across platforms
   * Code should be modular to facilitate re-use in other project
   * Depending on the project, creating a new software package may be helpful
   * etc.


### Permanently archived  
   * In a (file) format suitable for long-term preservation
   * in a (physical) format suitable for long-term preservation
   

### Version controlled
   * This aids transparency
   * Ultimately, most valuable for **you**


### Goals
1. Exactly reproducible
2. User friendly
3. Transparent
4. Reusable
5. Archived
6. Version controlled

**These are distinct goals**

**They pose distinct challenges**


### Focus: *Everyday reproducibility*
* Most of our goals are readily achievable for "everyday" projects
* The hard(er) challenges:
  * restricted access datasets
  * massive datasets
  * proprietary software
  * highly computationally intensive code


### Discussion
* Which reproducibility goals have you attempted on a project?  
  Which do you regularly strive for?
* What challenges have you run into?  
* Any interesting / notable experiences?  
* What lessons have you learned?  
* What tools do you find helpful?
