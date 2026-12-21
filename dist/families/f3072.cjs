const {createElement}=require("react");
const {LinearPeopleFaceFrown}=require("../icons/LinearPeopleFaceFrown.cjs");
const styles={linear:LinearPeopleFaceFrown};
function PeopleFaceFrown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PeopleFaceFrown=PeopleFaceFrown;
