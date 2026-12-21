const {createElement}=require("react");
const {LinearEditingObjectsAlignRightAlt}=require("../icons/LinearEditingObjectsAlignRightAlt.cjs");
const styles={linear:LinearEditingObjectsAlignRightAlt};
function ObjectsAlignRightAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignRightAlt=ObjectsAlignRightAlt;
