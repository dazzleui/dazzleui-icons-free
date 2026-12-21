const {createElement}=require("react");
const {LinearEditingDotsVerticalAlt}=require("../icons/LinearEditingDotsVerticalAlt.cjs");
const styles={linear:LinearEditingDotsVerticalAlt};
function DotsVerticalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DotsVerticalAlt=DotsVerticalAlt;
