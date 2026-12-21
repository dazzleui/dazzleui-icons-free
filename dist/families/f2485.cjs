const {createElement}=require("react");
const {LinearEditingObjectsAlignLeftAlt}=require("../icons/LinearEditingObjectsAlignLeftAlt.cjs");
const styles={linear:LinearEditingObjectsAlignLeftAlt};
function ObjectsAlignLeftAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignLeftAlt=ObjectsAlignLeftAlt;
