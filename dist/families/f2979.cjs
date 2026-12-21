const {createElement}=require("react");
const {LinearMedicalHealthEye}=require("../icons/LinearMedicalHealthEye.cjs");
const styles={linear:LinearMedicalHealthEye};
function Eye({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Eye=Eye;
