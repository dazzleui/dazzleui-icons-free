const {createElement}=require("react");
const {LinearBusinessBriefcaseDollar}=require("../icons/LinearBusinessBriefcaseDollar.cjs");
const styles={linear:LinearBusinessBriefcaseDollar};
function BriefcaseDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BriefcaseDollar=BriefcaseDollar;
