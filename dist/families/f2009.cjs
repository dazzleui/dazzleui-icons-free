const {createElement}=require("react");
const {LinearBusinessBriefcaseAlt4}=require("../icons/LinearBusinessBriefcaseAlt4.cjs");
const styles={linear:LinearBusinessBriefcaseAlt4};
function BriefcaseAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BriefcaseAlt4=BriefcaseAlt4;
