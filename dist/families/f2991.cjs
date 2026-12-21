const {createElement}=require("react");
const {LinearMedicalHealthPrescriptionBottle}=require("../icons/LinearMedicalHealthPrescriptionBottle.cjs");
const styles={linear:LinearMedicalHealthPrescriptionBottle};
function PrescriptionBottle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PrescriptionBottle=PrescriptionBottle;
