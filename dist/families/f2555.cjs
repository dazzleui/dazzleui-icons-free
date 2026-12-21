const {createElement}=require("react");
const {LinearEducationGraduationHatAlt1}=require("../icons/LinearEducationGraduationHatAlt1.cjs");
const styles={linear:LinearEducationGraduationHatAlt1};
function GraduationHatAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GraduationHatAlt1=GraduationHatAlt1;
