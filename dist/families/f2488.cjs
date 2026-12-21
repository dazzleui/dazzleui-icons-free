const {createElement}=require("react");
const {LinearEditingObjectsAlignRight}=require("../icons/LinearEditingObjectsAlignRight.cjs");
const styles={linear:LinearEditingObjectsAlignRight};
function ObjectsAlignRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignRight=ObjectsAlignRight;
