const {createElement}=require("react");
const {LinearSpinnersPalette}=require("../icons/LinearSpinnersPalette.cjs");
const styles={linear:LinearSpinnersPalette};
function Palette({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Palette=Palette;
