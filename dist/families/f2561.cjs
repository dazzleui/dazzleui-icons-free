const {createElement}=require("react");
const {LinearEducationMedal}=require("../icons/LinearEducationMedal.cjs");
const styles={linear:LinearEducationMedal};
function Medal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Medal=Medal;
