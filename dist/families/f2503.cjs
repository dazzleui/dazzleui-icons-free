const {createElement}=require("react");
const {LinearEditingPenSlash}=require("../icons/LinearEditingPenSlash.cjs");
const styles={linear:LinearEditingPenSlash};
function PenSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PenSlash=PenSlash;
