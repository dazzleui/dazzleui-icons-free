const {createElement}=require("react");
const {LinearTextFormattingAlignJustify}=require("../icons/LinearTextFormattingAlignJustify.cjs");
const styles={linear:LinearTextFormattingAlignJustify};
function AlignJustify({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlignJustify=AlignJustify;
