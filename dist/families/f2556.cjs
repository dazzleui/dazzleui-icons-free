const {createElement}=require("react");
const {LinearEducationGraduationHatAlt2}=require("../icons/LinearEducationGraduationHatAlt2.cjs");
const styles={linear:LinearEducationGraduationHatAlt2};
function GraduationHatAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GraduationHatAlt2=GraduationHatAlt2;
