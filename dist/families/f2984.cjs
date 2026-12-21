const {createElement}=require("react");
const {LinearMedicalHealthLaptopMedical}=require("../icons/LinearMedicalHealthLaptopMedical.cjs");
const styles={linear:LinearMedicalHealthLaptopMedical};
function LaptopMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopMedical=LaptopMedical;
