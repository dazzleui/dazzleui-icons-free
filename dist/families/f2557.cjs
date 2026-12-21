const {createElement}=require("react");
const {LinearEducationGraduationHatAlt}=require("../icons/LinearEducationGraduationHatAlt.cjs");
const styles={linear:LinearEducationGraduationHatAlt};
function GraduationHatAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GraduationHatAlt=GraduationHatAlt;
