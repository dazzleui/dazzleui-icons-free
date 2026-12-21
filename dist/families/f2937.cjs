const {createElement}=require("react");
const {LinearMapsSignsPost}=require("../icons/LinearMapsSignsPost.cjs");
const styles={linear:LinearMapsSignsPost};
function MapsSignsPost({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MapsSignsPost=MapsSignsPost;
