const {createElement}=require("react");
const {LinearEditingDotsHorizontal}=require("../icons/LinearEditingDotsHorizontal.cjs");
const styles={linear:LinearEditingDotsHorizontal};
function DotsHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DotsHorizontal=DotsHorizontal;
