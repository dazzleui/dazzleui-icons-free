const {createElement}=require("react");
const {LinearBusinessBriefcaseAlt1}=require("../icons/LinearBusinessBriefcaseAlt1.cjs");
const styles={linear:LinearBusinessBriefcaseAlt1};
function BriefcaseAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BriefcaseAlt1=BriefcaseAlt1;
