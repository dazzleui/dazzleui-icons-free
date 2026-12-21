const {createElement}=require("react");
const {LinearEditingPenClipSlash}=require("../icons/LinearEditingPenClipSlash.cjs");
const styles={linear:LinearEditingPenClipSlash};
function PenClipSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PenClipSlash=PenClipSlash;
