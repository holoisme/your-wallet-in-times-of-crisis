
import React, { JSX } from 'react';

export type ReactComponent<P = {}> = React.FC<Readonly<P>>

export type ApplicationRoute = React.FC<{}>

export type ApplicationLayout = React.FC<{}>

export type Setter<T> = React.Dispatch<React.SetStateAction<T>>

export type ContainerProps = JSX.IntrinsicElements['div']

export type UpdateFunction<T> = (f: ((option: T) => any) | Partial<T>) => void;

// export default ReactComponent;
