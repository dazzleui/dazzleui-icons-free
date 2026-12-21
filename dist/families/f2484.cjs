const {createElement}=require("react");
const {LinearEditingObjectsAlignCenterVertical}=require("../icons/LinearEditingObjectsAlignCenterVertical.cjs");
const styles={linear:LinearEditingObjectsAlignCenterVertical};
function ObjectsAlignCenterVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignCenterVertical=ObjectsAlignCenterVertical;
