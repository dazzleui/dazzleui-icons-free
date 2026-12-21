const {createElement}=require("react");
const {LinearEducationSwatchbook}=require("../icons/LinearEducationSwatchbook.cjs");
const styles={linear:LinearEducationSwatchbook};
function Swatchbook({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Swatchbook=Swatchbook;
