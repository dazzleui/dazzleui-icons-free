const {createElement}=require("react");
const {LinearEditingDotsHorizontalAlt}=require("../icons/LinearEditingDotsHorizontalAlt.cjs");
const styles={linear:LinearEditingDotsHorizontalAlt};
function DotsHorizontalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DotsHorizontalAlt=DotsHorizontalAlt;
