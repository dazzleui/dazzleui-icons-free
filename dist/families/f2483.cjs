const {createElement}=require("react");
const {LinearEditingObjectsAlignCenterVerticalAlt}=require("../icons/LinearEditingObjectsAlignCenterVerticalAlt.cjs");
const styles={linear:LinearEditingObjectsAlignCenterVerticalAlt};
function ObjectsAlignCenterVerticalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignCenterVerticalAlt=ObjectsAlignCenterVerticalAlt;
