const {createElement}=require("react");
const {LinearEducationRuler}=require("../icons/LinearEducationRuler.cjs");
const styles={linear:LinearEducationRuler};
function Ruler({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Ruler=Ruler;
