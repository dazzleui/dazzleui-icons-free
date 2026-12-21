const {createElement}=require("react");
const {LinearBusinessBriefcaseAlt2}=require("../icons/LinearBusinessBriefcaseAlt2.cjs");
const styles={linear:LinearBusinessBriefcaseAlt2};
function BriefcaseAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BriefcaseAlt2=BriefcaseAlt2;
