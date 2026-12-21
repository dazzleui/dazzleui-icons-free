const {createElement}=require("react");
const {LinearEducationGlasses}=require("../icons/LinearEducationGlasses.cjs");
const styles={linear:LinearEducationGlasses};
function Glasses({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Glasses=Glasses;
