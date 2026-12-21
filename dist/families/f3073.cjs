const {createElement}=require("react");
const {LinearPeopleFaceSmile}=require("../icons/LinearPeopleFaceSmile.cjs");
const styles={linear:LinearPeopleFaceSmile};
function PeopleFaceSmile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PeopleFaceSmile=PeopleFaceSmile;
