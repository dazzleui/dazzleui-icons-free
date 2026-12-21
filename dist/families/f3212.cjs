const {createElement}=require("react");
const {LinearShapesStarAlt4}=require("../icons/LinearShapesStarAlt4.cjs");
const styles={linear:LinearShapesStarAlt4};
function StarAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StarAlt4=StarAlt4;
