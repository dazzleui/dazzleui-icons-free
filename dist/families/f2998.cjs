const {createElement}=require("react");
const {LinearMedicalHealthVirusCovid19}=require("../icons/LinearMedicalHealthVirusCovid19.cjs");
const styles={linear:LinearMedicalHealthVirusCovid19};
function VirusCovid19({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VirusCovid19=VirusCovid19;
