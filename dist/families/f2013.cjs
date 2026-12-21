const {createElement}=require("react");
const {LinearBusinessBriefcase}=require("../icons/LinearBusinessBriefcase.cjs");
const styles={linear:LinearBusinessBriefcase};
function Briefcase({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Briefcase=Briefcase;
