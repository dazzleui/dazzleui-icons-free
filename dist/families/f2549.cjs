const {createElement}=require("react");
const {LinearEducationBackpackAlt}=require("../icons/LinearEducationBackpackAlt.cjs");
const styles={linear:LinearEducationBackpackAlt};
function BackpackAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BackpackAlt=BackpackAlt;
