const {createElement}=require("react");
const {LinearSecurityBugSlash}=require("../icons/LinearSecurityBugSlash.cjs");
const styles={linear:LinearSecurityBugSlash};
function BugSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BugSlash=BugSlash;
