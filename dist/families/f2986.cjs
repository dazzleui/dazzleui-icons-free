const {createElement}=require("react");
const {LinearMedicalHealthMicroscope}=require("../icons/LinearMedicalHealthMicroscope.cjs");
const styles={linear:LinearMedicalHealthMicroscope};
function Microscope({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Microscope=Microscope;
