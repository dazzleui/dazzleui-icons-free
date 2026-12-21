const {createElement}=require("react");
const {LinearEducationRulerTraingle}=require("../icons/LinearEducationRulerTraingle.cjs");
const styles={linear:LinearEducationRulerTraingle};
function RulerTraingle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RulerTraingle=RulerTraingle;
