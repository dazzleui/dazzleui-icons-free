const {createElement}=require("react");
const {LinearShapesStarAlt3}=require("../icons/LinearShapesStarAlt3.cjs");
const styles={linear:LinearShapesStarAlt3};
function StarAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StarAlt3=StarAlt3;
