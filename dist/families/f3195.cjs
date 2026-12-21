const {createElement}=require("react");
const {LinearShapesHexagon}=require("../icons/LinearShapesHexagon.cjs");
const styles={linear:LinearShapesHexagon};
function Hexagon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Hexagon=Hexagon;
