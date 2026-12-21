const {createElement}=require("react");
const {LinearEditingObjectsAlignTop}=require("../icons/LinearEditingObjectsAlignTop.cjs");
const styles={linear:LinearEditingObjectsAlignTop};
function ObjectsAlignTop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignTop=ObjectsAlignTop;
