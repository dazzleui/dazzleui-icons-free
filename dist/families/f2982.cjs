const {createElement}=require("react");
const {LinearMedicalHealthIdCardClip}=require("../icons/LinearMedicalHealthIdCardClip.cjs");
const styles={linear:LinearMedicalHealthIdCardClip};
function IdCardClip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.IdCardClip=IdCardClip;
