import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CanchaModel = runtime.Types.Result.DefaultSelection<Prisma.$CanchaPayload>;
export type AggregateCancha = {
    _count: CanchaCountAggregateOutputType | null;
    _avg: CanchaAvgAggregateOutputType | null;
    _sum: CanchaSumAggregateOutputType | null;
    _min: CanchaMinAggregateOutputType | null;
    _max: CanchaMaxAggregateOutputType | null;
};
export type CanchaAvgAggregateOutputType = {
    id: number | null;
    precioHora: number | null;
};
export type CanchaSumAggregateOutputType = {
    id: number | null;
    precioHora: number | null;
};
export type CanchaMinAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    deporte: string | null;
    precioHora: number | null;
};
export type CanchaMaxAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    deporte: string | null;
    precioHora: number | null;
};
export type CanchaCountAggregateOutputType = {
    id: number;
    nombre: number;
    deporte: number;
    precioHora: number;
    _all: number;
};
export type CanchaAvgAggregateInputType = {
    id?: true;
    precioHora?: true;
};
export type CanchaSumAggregateInputType = {
    id?: true;
    precioHora?: true;
};
export type CanchaMinAggregateInputType = {
    id?: true;
    nombre?: true;
    deporte?: true;
    precioHora?: true;
};
export type CanchaMaxAggregateInputType = {
    id?: true;
    nombre?: true;
    deporte?: true;
    precioHora?: true;
};
export type CanchaCountAggregateInputType = {
    id?: true;
    nombre?: true;
    deporte?: true;
    precioHora?: true;
    _all?: true;
};
export type CanchaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CanchaWhereInput;
    orderBy?: Prisma.CanchaOrderByWithRelationInput | Prisma.CanchaOrderByWithRelationInput[];
    cursor?: Prisma.CanchaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CanchaCountAggregateInputType;
    _avg?: CanchaAvgAggregateInputType;
    _sum?: CanchaSumAggregateInputType;
    _min?: CanchaMinAggregateInputType;
    _max?: CanchaMaxAggregateInputType;
};
export type GetCanchaAggregateType<T extends CanchaAggregateArgs> = {
    [P in keyof T & keyof AggregateCancha]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCancha[P]> : Prisma.GetScalarType<T[P], AggregateCancha[P]>;
};
export type CanchaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CanchaWhereInput;
    orderBy?: Prisma.CanchaOrderByWithAggregationInput | Prisma.CanchaOrderByWithAggregationInput[];
    by: Prisma.CanchaScalarFieldEnum[] | Prisma.CanchaScalarFieldEnum;
    having?: Prisma.CanchaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CanchaCountAggregateInputType | true;
    _avg?: CanchaAvgAggregateInputType;
    _sum?: CanchaSumAggregateInputType;
    _min?: CanchaMinAggregateInputType;
    _max?: CanchaMaxAggregateInputType;
};
export type CanchaGroupByOutputType = {
    id: number;
    nombre: string;
    deporte: string;
    precioHora: number;
    _count: CanchaCountAggregateOutputType | null;
    _avg: CanchaAvgAggregateOutputType | null;
    _sum: CanchaSumAggregateOutputType | null;
    _min: CanchaMinAggregateOutputType | null;
    _max: CanchaMaxAggregateOutputType | null;
};
export type GetCanchaGroupByPayload<T extends CanchaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CanchaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CanchaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CanchaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CanchaGroupByOutputType[P]>;
}>>;
export type CanchaWhereInput = {
    AND?: Prisma.CanchaWhereInput | Prisma.CanchaWhereInput[];
    OR?: Prisma.CanchaWhereInput[];
    NOT?: Prisma.CanchaWhereInput | Prisma.CanchaWhereInput[];
    id?: Prisma.IntFilter<"Cancha"> | number;
    nombre?: Prisma.StringFilter<"Cancha"> | string;
    deporte?: Prisma.StringFilter<"Cancha"> | string;
    precioHora?: Prisma.FloatFilter<"Cancha"> | number;
    reservas?: Prisma.ReservaListRelationFilter;
};
export type CanchaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    deporte?: Prisma.SortOrder;
    precioHora?: Prisma.SortOrder;
    reservas?: Prisma.ReservaOrderByRelationAggregateInput;
};
export type CanchaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.CanchaWhereInput | Prisma.CanchaWhereInput[];
    OR?: Prisma.CanchaWhereInput[];
    NOT?: Prisma.CanchaWhereInput | Prisma.CanchaWhereInput[];
    nombre?: Prisma.StringFilter<"Cancha"> | string;
    deporte?: Prisma.StringFilter<"Cancha"> | string;
    precioHora?: Prisma.FloatFilter<"Cancha"> | number;
    reservas?: Prisma.ReservaListRelationFilter;
}, "id">;
export type CanchaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    deporte?: Prisma.SortOrder;
    precioHora?: Prisma.SortOrder;
    _count?: Prisma.CanchaCountOrderByAggregateInput;
    _avg?: Prisma.CanchaAvgOrderByAggregateInput;
    _max?: Prisma.CanchaMaxOrderByAggregateInput;
    _min?: Prisma.CanchaMinOrderByAggregateInput;
    _sum?: Prisma.CanchaSumOrderByAggregateInput;
};
export type CanchaScalarWhereWithAggregatesInput = {
    AND?: Prisma.CanchaScalarWhereWithAggregatesInput | Prisma.CanchaScalarWhereWithAggregatesInput[];
    OR?: Prisma.CanchaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CanchaScalarWhereWithAggregatesInput | Prisma.CanchaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Cancha"> | number;
    nombre?: Prisma.StringWithAggregatesFilter<"Cancha"> | string;
    deporte?: Prisma.StringWithAggregatesFilter<"Cancha"> | string;
    precioHora?: Prisma.FloatWithAggregatesFilter<"Cancha"> | number;
};
export type CanchaCreateInput = {
    nombre: string;
    deporte: string;
    precioHora: number;
    reservas?: Prisma.ReservaCreateNestedManyWithoutCanchaInput;
};
export type CanchaUncheckedCreateInput = {
    id?: number;
    nombre: string;
    deporte: string;
    precioHora: number;
    reservas?: Prisma.ReservaUncheckedCreateNestedManyWithoutCanchaInput;
};
export type CanchaUpdateInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    deporte?: Prisma.StringFieldUpdateOperationsInput | string;
    precioHora?: Prisma.FloatFieldUpdateOperationsInput | number;
    reservas?: Prisma.ReservaUpdateManyWithoutCanchaNestedInput;
};
export type CanchaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    deporte?: Prisma.StringFieldUpdateOperationsInput | string;
    precioHora?: Prisma.FloatFieldUpdateOperationsInput | number;
    reservas?: Prisma.ReservaUncheckedUpdateManyWithoutCanchaNestedInput;
};
export type CanchaCreateManyInput = {
    id?: number;
    nombre: string;
    deporte: string;
    precioHora: number;
};
export type CanchaUpdateManyMutationInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    deporte?: Prisma.StringFieldUpdateOperationsInput | string;
    precioHora?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type CanchaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    deporte?: Prisma.StringFieldUpdateOperationsInput | string;
    precioHora?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type CanchaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    deporte?: Prisma.SortOrder;
    precioHora?: Prisma.SortOrder;
};
export type CanchaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    precioHora?: Prisma.SortOrder;
};
export type CanchaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    deporte?: Prisma.SortOrder;
    precioHora?: Prisma.SortOrder;
};
export type CanchaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    deporte?: Prisma.SortOrder;
    precioHora?: Prisma.SortOrder;
};
export type CanchaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    precioHora?: Prisma.SortOrder;
};
export type CanchaScalarRelationFilter = {
    is?: Prisma.CanchaWhereInput;
    isNot?: Prisma.CanchaWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type CanchaCreateNestedOneWithoutReservasInput = {
    create?: Prisma.XOR<Prisma.CanchaCreateWithoutReservasInput, Prisma.CanchaUncheckedCreateWithoutReservasInput>;
    connectOrCreate?: Prisma.CanchaCreateOrConnectWithoutReservasInput;
    connect?: Prisma.CanchaWhereUniqueInput;
};
export type CanchaUpdateOneRequiredWithoutReservasNestedInput = {
    create?: Prisma.XOR<Prisma.CanchaCreateWithoutReservasInput, Prisma.CanchaUncheckedCreateWithoutReservasInput>;
    connectOrCreate?: Prisma.CanchaCreateOrConnectWithoutReservasInput;
    upsert?: Prisma.CanchaUpsertWithoutReservasInput;
    connect?: Prisma.CanchaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CanchaUpdateToOneWithWhereWithoutReservasInput, Prisma.CanchaUpdateWithoutReservasInput>, Prisma.CanchaUncheckedUpdateWithoutReservasInput>;
};
export type CanchaCreateWithoutReservasInput = {
    nombre: string;
    deporte: string;
    precioHora: number;
};
export type CanchaUncheckedCreateWithoutReservasInput = {
    id?: number;
    nombre: string;
    deporte: string;
    precioHora: number;
};
export type CanchaCreateOrConnectWithoutReservasInput = {
    where: Prisma.CanchaWhereUniqueInput;
    create: Prisma.XOR<Prisma.CanchaCreateWithoutReservasInput, Prisma.CanchaUncheckedCreateWithoutReservasInput>;
};
export type CanchaUpsertWithoutReservasInput = {
    update: Prisma.XOR<Prisma.CanchaUpdateWithoutReservasInput, Prisma.CanchaUncheckedUpdateWithoutReservasInput>;
    create: Prisma.XOR<Prisma.CanchaCreateWithoutReservasInput, Prisma.CanchaUncheckedCreateWithoutReservasInput>;
    where?: Prisma.CanchaWhereInput;
};
export type CanchaUpdateToOneWithWhereWithoutReservasInput = {
    where?: Prisma.CanchaWhereInput;
    data: Prisma.XOR<Prisma.CanchaUpdateWithoutReservasInput, Prisma.CanchaUncheckedUpdateWithoutReservasInput>;
};
export type CanchaUpdateWithoutReservasInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    deporte?: Prisma.StringFieldUpdateOperationsInput | string;
    precioHora?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type CanchaUncheckedUpdateWithoutReservasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    deporte?: Prisma.StringFieldUpdateOperationsInput | string;
    precioHora?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type CanchaCountOutputType = {
    reservas: number;
};
export type CanchaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reservas?: boolean | CanchaCountOutputTypeCountReservasArgs;
};
export type CanchaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaCountOutputTypeSelect<ExtArgs> | null;
};
export type CanchaCountOutputTypeCountReservasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReservaWhereInput;
};
export type CanchaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    deporte?: boolean;
    precioHora?: boolean;
    reservas?: boolean | Prisma.Cancha$reservasArgs<ExtArgs>;
    _count?: boolean | Prisma.CanchaCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cancha"]>;
export type CanchaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    deporte?: boolean;
    precioHora?: boolean;
}, ExtArgs["result"]["cancha"]>;
export type CanchaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    deporte?: boolean;
    precioHora?: boolean;
}, ExtArgs["result"]["cancha"]>;
export type CanchaSelectScalar = {
    id?: boolean;
    nombre?: boolean;
    deporte?: boolean;
    precioHora?: boolean;
};
export type CanchaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nombre" | "deporte" | "precioHora", ExtArgs["result"]["cancha"]>;
export type CanchaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reservas?: boolean | Prisma.Cancha$reservasArgs<ExtArgs>;
    _count?: boolean | Prisma.CanchaCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CanchaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type CanchaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $CanchaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Cancha";
    objects: {
        reservas: Prisma.$ReservaPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nombre: string;
        deporte: string;
        precioHora: number;
    }, ExtArgs["result"]["cancha"]>;
    composites: {};
};
export type CanchaGetPayload<S extends boolean | null | undefined | CanchaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CanchaPayload, S>;
export type CanchaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CanchaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CanchaCountAggregateInputType | true;
};
export interface CanchaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Cancha'];
        meta: {
            name: 'Cancha';
        };
    };
    findUnique<T extends CanchaFindUniqueArgs>(args: Prisma.SelectSubset<T, CanchaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CanchaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CanchaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CanchaFindFirstArgs>(args?: Prisma.SelectSubset<T, CanchaFindFirstArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CanchaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CanchaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CanchaFindManyArgs>(args?: Prisma.SelectSubset<T, CanchaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CanchaCreateArgs>(args: Prisma.SelectSubset<T, CanchaCreateArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CanchaCreateManyArgs>(args?: Prisma.SelectSubset<T, CanchaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CanchaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CanchaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CanchaDeleteArgs>(args: Prisma.SelectSubset<T, CanchaDeleteArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CanchaUpdateArgs>(args: Prisma.SelectSubset<T, CanchaUpdateArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CanchaDeleteManyArgs>(args?: Prisma.SelectSubset<T, CanchaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CanchaUpdateManyArgs>(args: Prisma.SelectSubset<T, CanchaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CanchaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CanchaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CanchaUpsertArgs>(args: Prisma.SelectSubset<T, CanchaUpsertArgs<ExtArgs>>): Prisma.Prisma__CanchaClient<runtime.Types.Result.GetResult<Prisma.$CanchaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CanchaCountArgs>(args?: Prisma.Subset<T, CanchaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CanchaCountAggregateOutputType> : number>;
    aggregate<T extends CanchaAggregateArgs>(args: Prisma.Subset<T, CanchaAggregateArgs>): Prisma.PrismaPromise<GetCanchaAggregateType<T>>;
    groupBy<T extends CanchaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CanchaGroupByArgs['orderBy'];
    } : {
        orderBy?: CanchaGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CanchaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCanchaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CanchaFieldRefs;
}
export interface Prisma__CanchaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    reservas<T extends Prisma.Cancha$reservasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Cancha$reservasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReservaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CanchaFieldRefs {
    readonly id: Prisma.FieldRef<"Cancha", 'Int'>;
    readonly nombre: Prisma.FieldRef<"Cancha", 'String'>;
    readonly deporte: Prisma.FieldRef<"Cancha", 'String'>;
    readonly precioHora: Prisma.FieldRef<"Cancha", 'Float'>;
}
export type CanchaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    where: Prisma.CanchaWhereUniqueInput;
};
export type CanchaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    where: Prisma.CanchaWhereUniqueInput;
};
export type CanchaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    where?: Prisma.CanchaWhereInput;
    orderBy?: Prisma.CanchaOrderByWithRelationInput | Prisma.CanchaOrderByWithRelationInput[];
    cursor?: Prisma.CanchaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CanchaScalarFieldEnum | Prisma.CanchaScalarFieldEnum[];
};
export type CanchaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    where?: Prisma.CanchaWhereInput;
    orderBy?: Prisma.CanchaOrderByWithRelationInput | Prisma.CanchaOrderByWithRelationInput[];
    cursor?: Prisma.CanchaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CanchaScalarFieldEnum | Prisma.CanchaScalarFieldEnum[];
};
export type CanchaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    where?: Prisma.CanchaWhereInput;
    orderBy?: Prisma.CanchaOrderByWithRelationInput | Prisma.CanchaOrderByWithRelationInput[];
    cursor?: Prisma.CanchaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CanchaScalarFieldEnum | Prisma.CanchaScalarFieldEnum[];
};
export type CanchaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CanchaCreateInput, Prisma.CanchaUncheckedCreateInput>;
};
export type CanchaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CanchaCreateManyInput | Prisma.CanchaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CanchaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    data: Prisma.CanchaCreateManyInput | Prisma.CanchaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CanchaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CanchaUpdateInput, Prisma.CanchaUncheckedUpdateInput>;
    where: Prisma.CanchaWhereUniqueInput;
};
export type CanchaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CanchaUpdateManyMutationInput, Prisma.CanchaUncheckedUpdateManyInput>;
    where?: Prisma.CanchaWhereInput;
    limit?: number;
};
export type CanchaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CanchaUpdateManyMutationInput, Prisma.CanchaUncheckedUpdateManyInput>;
    where?: Prisma.CanchaWhereInput;
    limit?: number;
};
export type CanchaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    where: Prisma.CanchaWhereUniqueInput;
    create: Prisma.XOR<Prisma.CanchaCreateInput, Prisma.CanchaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CanchaUpdateInput, Prisma.CanchaUncheckedUpdateInput>;
};
export type CanchaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
    where: Prisma.CanchaWhereUniqueInput;
};
export type CanchaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CanchaWhereInput;
    limit?: number;
};
export type Cancha$reservasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservaSelect<ExtArgs> | null;
    omit?: Prisma.ReservaOmit<ExtArgs> | null;
    include?: Prisma.ReservaInclude<ExtArgs> | null;
    where?: Prisma.ReservaWhereInput;
    orderBy?: Prisma.ReservaOrderByWithRelationInput | Prisma.ReservaOrderByWithRelationInput[];
    cursor?: Prisma.ReservaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReservaScalarFieldEnum | Prisma.ReservaScalarFieldEnum[];
};
export type CanchaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CanchaSelect<ExtArgs> | null;
    omit?: Prisma.CanchaOmit<ExtArgs> | null;
    include?: Prisma.CanchaInclude<ExtArgs> | null;
};
