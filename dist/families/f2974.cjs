const {createElement}=require("react");
const {LinearMedicalHealthCapsule}=require("../icons/LinearMedicalHealthCapsule.cjs");
const styles={linear:LinearMedicalHealthCapsule};
function Capsule({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Capsule=Capsule;
