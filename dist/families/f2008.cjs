const {createElement}=require("react");
const {LinearBusinessBriefcaseAlt3}=require("../icons/LinearBusinessBriefcaseAlt3.cjs");
const styles={linear:LinearBusinessBriefcaseAlt3};
function BriefcaseAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BriefcaseAlt3=BriefcaseAlt3;
