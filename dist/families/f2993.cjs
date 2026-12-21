const {createElement}=require("react");
const {LinearMedicalHealthSquareMedical}=require("../icons/LinearMedicalHealthSquareMedical.cjs");
const styles={linear:LinearMedicalHealthSquareMedical};
function SquareMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareMedical=SquareMedical;
