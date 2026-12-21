const {createElement}=require("react");
const {LinearMedicalHealthVial}=require("../icons/LinearMedicalHealthVial.cjs");
const styles={linear:LinearMedicalHealthVial};
function Vial({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Vial=Vial;
