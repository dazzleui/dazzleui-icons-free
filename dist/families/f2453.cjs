const {createElement}=require("react");
const {LinearEditingDistributeSpacingVertical}=require("../icons/LinearEditingDistributeSpacingVertical.cjs");
const styles={linear:LinearEditingDistributeSpacingVertical};
function DistributeSpacingVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DistributeSpacingVertical=DistributeSpacingVertical;
