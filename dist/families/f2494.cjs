const {createElement}=require("react");
const {LinearEditingPaintbrush}=require("../icons/LinearEditingPaintbrush.cjs");
const styles={linear:LinearEditingPaintbrush};
function Paintbrush({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Paintbrush=Paintbrush;
