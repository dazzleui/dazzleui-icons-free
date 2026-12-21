const {createElement}=require("react");
const {LinearTextFormattingAlignCenterAlt}=require("../icons/LinearTextFormattingAlignCenterAlt.cjs");
const styles={linear:LinearTextFormattingAlignCenterAlt};
function AlignCenterAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignCenterAlt=AlignCenterAlt;
