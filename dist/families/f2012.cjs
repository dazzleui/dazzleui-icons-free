const {createElement}=require("react");
const {LinearBusinessBriefcasePlus}=require("../icons/LinearBusinessBriefcasePlus.cjs");
const styles={linear:LinearBusinessBriefcasePlus};
function BriefcasePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BriefcasePlus=BriefcasePlus;
