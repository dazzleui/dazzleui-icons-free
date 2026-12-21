const {createElement}=require("react");
const {LinearMapsGlobe}=require("../icons/LinearMapsGlobe.cjs");
const styles={linear:LinearMapsGlobe};
function Globe({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Globe=Globe;
