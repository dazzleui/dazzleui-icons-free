const {createElement}=require("react");
const {LinearShapesStarAlt2}=require("../icons/LinearShapesStarAlt2.cjs");
const styles={linear:LinearShapesStarAlt2};
function StarAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StarAlt2=StarAlt2;
