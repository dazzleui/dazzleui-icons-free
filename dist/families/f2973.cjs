const {createElement}=require("react");
const {LinearMedicalHealthBriefcaseMedical}=require("../icons/LinearMedicalHealthBriefcaseMedical.cjs");
const styles={linear:LinearMedicalHealthBriefcaseMedical};
function BriefcaseMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BriefcaseMedical=BriefcaseMedical;
